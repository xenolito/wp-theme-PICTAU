<?php
/**
 * Diagnostico temporal: crea un evento de prueba (5-10 min en el futuro, sin
 * invitados) en cada calendario de Outlook conectado a FluentBooking, con
 * isOnlineMeeting=true + onlineMeetingProvider=teamsForBusiness -- exactamente
 * los mismos parametros que usa fluent-booking-pro al crear una reserva real
 * (ver Outlook/Bootstrap.php::createEvent()) -- y muestra la respuesta cruda
 * de Microsoft Graph. Borra el evento de prueba inmediatamente despues.
 *
 * USO:
 * 1. Sube este fichero a wp-content/mu-plugins/ (crea la carpeta si no existe).
 * 2. Con sesion de administrador abierta en wp-admin, visita:
 *    https://TU-DOMINIO/wp-admin/?fb_teams_diagnostic=run-once-2026-checkteams
 * 3. Lee el JSON de salida.
 * 4. BORRA ESTE FICHERO del servidor en cuanto termines -- es solo para uso puntual.
 */

add_action('admin_init', function () {
	if (!isset($_GET['fb_teams_diagnostic']) || $_GET['fb_teams_diagnostic'] !== 'run-once-2026-checkteams') {
		return;
	}

	if (!current_user_can('manage_options')) {
		wp_die('No tienes permisos suficientes.');
	}

	if (!class_exists('\FluentBookingPro\App\Services\Integrations\Calendars\Outlook\OutlookHelper')) {
		header('Content-Type: application/json');
		echo json_encode(['error' => 'La clase de integracion Outlook de fluent-booking-pro no existe. ¿Esta el plugin activo?'], JSON_PRETTY_PRINT);
		exit;
	}

	$results = [];

	try {
		$metas = \FluentBooking\App\Models\Meta::where('object_type', '_outlook_user_token')->get();

		if ($metas->isEmpty()) {
			echo json_encode(['error' => 'No se encontro ningun token de Outlook guardado (_outlook_user_token) en wp_fcal_meta.'], JSON_PRETTY_PRINT);
			exit;
		}

		foreach ($metas as $meta) {
			$userId = $meta->object_id;
			$user = get_user_by('id', $userId);
			$label = $user ? $user->user_email : ('user#' . $userId);

			$calendarApi = \FluentBookingPro\App\Services\Integrations\Calendars\Outlook\OutlookHelper::getApiClientByUserId($userId);

			if (!$calendarApi) {
				$results[$label] = ['error' => 'No se pudo construir el cliente API (token invalido?).'];
				continue;
			}

			if ($calendarApi->lastError) {
				$results[$label] = ['error' => 'Error al refrescar el token: ' . $calendarApi->lastError->get_error_message()];
				continue;
			}

			$calendarLists = \FluentBooking\Framework\Support\Arr::get($calendarApi->settings, 'calendar_lists', []);

			if (empty($calendarLists)) {
				$results[$label] = ['error' => 'No hay calendar_lists guardadas para esta cuenta.'];
				continue;
			}

			// Usamos el primer calendario con permiso de escritura (mismo criterio que el plugin).
			$calendarId = null;
			foreach ($calendarLists as $item) {
				if (\FluentBooking\Framework\Support\Arr::get($item, 'can_write') === 'yes') {
					$calendarId = \FluentBooking\Framework\Support\Arr::get($item, 'id');
					break;
				}
			}

			if (!$calendarId) {
				$results[$label] = ['error' => 'Ningun calendario con permiso de escritura (can_write=yes) encontrado.'];
				continue;
			}

			$start = gmdate('Y-m-d\TH:i:s', time() + 600);
			$end   = gmdate('Y-m-d\TH:i:s', time() + 900);

			$eventData = [
				'start'                 => ['dateTime' => $start, 'timeZone' => 'UTC'],
				'end'                   => ['dateTime' => $end, 'timeZone' => 'UTC'],
				'allowNewTimeProposals' => false,
				'subject'               => '[TEST DIAGNOSTICO - borrar si lo ves] Prueba API Teams',
				'isOnlineMeeting'       => true,
				'onlineMeetingProvider' => 'teamsForBusiness',
			];

			$response = $calendarApi->createEvent($calendarId, $eventData);

			if (is_wp_error($response)) {
				$results[$label] = [
					'calendar_id' => $calendarId,
					'error_code'  => $response->get_error_code(),
					'error'       => $response->get_error_message(),
					'error_data'  => $response->get_error_data(),
				];
				continue;
			}

			$joinUrl = \FluentBooking\Framework\Support\Arr::get($response, 'onlineMeeting.joinUrl');

			$results[$label] = [
				'calendar_id'      => $calendarId,
				'event_id'         => $response['id'] ?? null,
				'joinUrl'          => $joinUrl ?: '(VACIO - Microsoft no devolvio joinUrl, esta es la causa del bug)',
				'raw_onlineMeeting' => $response['onlineMeeting'] ?? null,
			];

			// Limpieza inmediata: borramos el evento de prueba.
			if (!empty($response['id'])) {
				$deleteResponse = $calendarApi->deleteEvent($response['id']);
				$results[$label]['cleanup'] = is_wp_error($deleteResponse)
					? ('NO se pudo borrar el evento de prueba: ' . $deleteResponse->get_error_message())
					: 'Evento de prueba borrado correctamente.';
			}
		}
	} catch (\Throwable $e) {
		$results['exception'] = $e->getMessage() . ' @ ' . $e->getFile() . ':' . $e->getLine();
	}

	header('Content-Type: application/json');
	echo json_encode($results, JSON_PRETTY_PRINT);
	exit;
});
