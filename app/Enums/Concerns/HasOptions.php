<?php

namespace App\Enums\Concerns;

/**
 * Valeurs d'un enum sous forme d'options de liste déroulante pour l'administration.
 */
trait HasOptions
{
    /**
     * @return list<array{value: string, label: string}>
     */
    public static function options(): array
    {
        return array_map(
            fn (self $case): array => ['value' => $case->value, 'label' => $case->label()],
            self::cases(),
        );
    }
}
