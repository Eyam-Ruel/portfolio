<?php

namespace Database\Factories;

use App\Models\Profile;
use Illuminate\Database\Eloquent\Factories\Factory;

/**
 * @extends Factory<Profile>
 */
class ProfileFactory extends Factory
{
    /**
     * Define the model's default state.
     *
     * @return array<string, mixed>
     */
    public function definition(): array
    {
        return [
            'name' => fake()->name(),
            'role' => 'Développeur web Full Stack',
            'school' => 'BUT Métiers du Multimédia et de l\'Internet',
            'availability' => 'En recherche d\'alternance',
            'email' => fake()->safeEmail(),
            'tagline' => fake()->sentence(12),
            'bio' => fake()->paragraphs(2),
            'anecdote' => fake()->sentence(),
            'rhythm' => 'Rythme : 1 semaine à l\'école, 1 semaine en entreprise',
            'cv_path' => null,
        ];
    }
}
