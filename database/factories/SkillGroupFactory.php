<?php

namespace Database\Factories;

use App\Enums\SkillIllustration;
use App\Models\SkillGroup;
use Illuminate\Database\Eloquent\Factories\Factory;

/**
 * @extends Factory<SkillGroup>
 */
class SkillGroupFactory extends Factory
{
    /**
     * Define the model's default state.
     *
     * @return array<string, mixed>
     */
    public function definition(): array
    {
        return [
            'name' => fake()->words(2, true),
            'illustration' => fake()->randomElement(SkillIllustration::cases()),
        ];
    }
}
