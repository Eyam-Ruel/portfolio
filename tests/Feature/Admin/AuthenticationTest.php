<?php

namespace Tests\Feature\Admin;

use App\Models\Profile;
use App\Models\User;
use Illuminate\Foundation\Testing\RefreshDatabase;
use Tests\TestCase;

class AuthenticationTest extends TestCase
{
    use RefreshDatabase;

    public function test_login_page_is_displayed(): void
    {
        $this->get('/admin/login')->assertOk();
    }

    public function test_admins_can_log_in(): void
    {
        Profile::factory()->create();
        $admin = User::factory()->admin()->create();

        $this->post('/admin/login', ['email' => $admin->email, 'password' => 'password'])
            ->assertRedirect('/admin');

        $this->assertAuthenticatedAs($admin);
    }

    public function test_wrong_password_is_rejected_without_revealing_which_field_is_wrong(): void
    {
        $admin = User::factory()->admin()->create();

        $this->from('/admin/login')
            ->post('/admin/login', ['email' => $admin->email, 'password' => 'mauvais'])
            ->assertRedirect('/admin/login')
            ->assertSessionHasErrors(['email' => 'Ces identifiants ne correspondent à aucun compte.']);

        $this->assertGuest();
    }

    public function test_login_is_blocked_after_too_many_attempts(): void
    {
        $admin = User::factory()->admin()->create();

        for ($attempt = 0; $attempt < 5; $attempt++) {
            $this->post('/admin/login', ['email' => $admin->email, 'password' => 'mauvais']);
        }

        $this->post('/admin/login', ['email' => $admin->email, 'password' => 'password'])
            ->assertSessionHasErrors('email');

        $this->assertGuest();
    }

    public function test_admins_can_log_out(): void
    {
        $this->actingAsAdmin();

        $this->post('/admin/logout')->assertRedirect('/admin/login');

        $this->assertGuest();
    }
}
