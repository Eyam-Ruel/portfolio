<?php

namespace App\Enums;

use App\Enums\Concerns\HasOptions;

/**
 * Réseaux proposés pour les liens du profil : chaque valeur correspond à une icône du front.
 */
enum SocialPlatform: string
{
    use HasOptions;

    case LinkedIn = 'linkedin';
    case GitHub = 'github';

    public function label(): string
    {
        return match ($this) {
            self::LinkedIn => 'LinkedIn',
            self::GitHub => 'GitHub',
        };
    }
}
