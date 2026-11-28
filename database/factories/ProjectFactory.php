<?php

namespace Database\Factories;

use App\Models\Project;
use Illuminate\Database\Eloquent\Factories\Factory;
use Illuminate\Support\Str;

/**
 * @extends Factory<Project>
 */
class ProjectFactory extends Factory
{
    /**
     * Define the model's default state.
     *
     * @return array<string, mixed>
     */
    public function definition(): array
    {
        return [
            'title' => $title = fake()->unique()->sentence(3),
            'slug' => Str::slug($title),
            'summary' => fake()->sentence(15),
            'image_path' => null,
            'image_alt' => null,
            'image_width' => null,
            'image_height' => null,
            'url' => fake()->optional()->url(),
            'started_on' => fake()->dateTimeBetween('-3 years', '-2 months')->format('Y-m-01'),
            'ended_on' => null,
            'is_featured' => false,
            'is_visible' => true,
        ];
    }

    /**
     * Projet mis en avant en tête de liste.
     */
    public function featured(): static
    {
        return $this->state(fn (array $attributes) => ['is_featured' => true]);
    }

    /**
     * Projet masqué du site public.
     */
    public function hidden(): static
    {
        return $this->state(fn (array $attributes) => ['is_visible' => false]);
    }
}
