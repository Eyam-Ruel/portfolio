<?php

namespace Database\Factories;

use App\Models\EducationEntry;
use Illuminate\Database\Eloquent\Factories\Factory;

/**
 * @extends Factory<EducationEntry>
 */
class EducationEntryFactory extends Factory
{
    /**
     * Define the model's default state.
     *
     * @return array<string, mixed>
     */
    public function definition(): array
    {
        return [
            'period' => (string) fake()->year(),
            'title' => fake()->sentence(3),
            'place' => fake()->company(),
            'detail' => fake()->sentence(),
        ];
    }
}
