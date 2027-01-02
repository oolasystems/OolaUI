<?php

namespace Tests\Feature;

use Tests\TestCase;

class ProductionHealthTest extends TestCase
{
    public function test_api_health_endpoint_is_public_and_reports_service_status(): void
    {
        $this->getJson('/api/v1/health')
            ->assertOk()
            ->assertJsonPath('status', 'ok')
            ->assertJsonPath('service', 'oolaui-api');
    }
}
