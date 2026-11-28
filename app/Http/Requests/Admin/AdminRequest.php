<?php

namespace App\Http\Requests\Admin;

use Illuminate\Foundation\Http\FormRequest;

/**
 * Base des formulaires de l'administration : réservés aux comptes admin.
 */
abstract class AdminRequest extends FormRequest
{
    /**
     * Determine if the user is authorized to make this request.
     */
    public function authorize(): bool
    {
        return (bool) $this->user()?->is_admin;
    }

    /**
     * Nettoie une liste de textes : espaces retirés, éléments vides supprimés, ordre conservé.
     *
     * @return list<mixed>
     */
    protected function cleanList(string $key): array
    {
        return collect((array) $this->input($key, []))
            ->map(fn ($item) => is_string($item) ? trim($item) : $item)
            ->filter(fn ($item) => $item !== '' && $item !== null)
            ->values()
            ->all();
    }
}
