<?php

namespace Database\Factories;

use App\Enums\SocialPlatform;
use App\Models\SocialLink;
use Illuminate\Database\Eloquent\Factories\Factory;

/**
 * @extends Factory<SocialLink>
 */
class SocialLinkFactory extends Factory
{
    /**
     * Define the model's default state.
     *
     * @return array<string, mixed>
     */
    public function definition(): array
    {
        return [
            'platform' => fake()->unique()->randomElement(SocialPlatform::cases()),
            'label' => fn (array $attributes): string => SocialPlatform::tryFrom((string) ($attributes['platform']->value ?? $attributes['platform']))?->label() ?? '',
            'handle' => fake()->userName(),
            'url' => fake()->url(),
        ];
    }
}
