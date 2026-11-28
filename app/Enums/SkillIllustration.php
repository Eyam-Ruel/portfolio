<?php

namespace App\Enums;

use App\Enums\Concerns\HasOptions;

/**
 * Illustrations animées disponibles pour un groupe de compétences.
 */
enum SkillIllustration: string
{
    use HasOptions;

    case Front = 'front';
    case Back = 'back';
    case DevOps = 'devops';
    case Design = 'design';

    public function label(): string
    {
        return match ($this) {
            self::Front => 'Front-end',
            self::Back => 'Back-end',
            self::DevOps => 'Outils & DevOps',
            self::Design => 'Conception',
        };
    }
}
