<?php

namespace Database\Seeders;

use App\Models\User;
use Illuminate\Database\Seeder;
use RuntimeException;

class AdminUserSeeder extends Seeder
{
    /**
     * Crée ou met à jour le compte administrateur.
     * Les identifiants viennent de ADMIN_EMAIL et ADMIN_PASSWORD (.env) : ils ne sont jamais écrits dans le code.
     */
    public function run(): void
    {
        $email = config('auth.admin.email');
        $password = config('auth.admin.password');

        if (blank($email) || blank($password)) {
            throw new RuntimeException('Définissez ADMIN_EMAIL et ADMIN_PASSWORD dans le fichier .env avant de lancer ce seeder.');
        }

        $admin = User::firstOrNew(['email' => $email]);

        $admin->forceFill([
            'name' => 'Administration',
            'password' => $password,
            'is_admin' => true,
            'email_verified_at' => $admin->email_verified_at ?? now(),
        ])->save();
    }
}
