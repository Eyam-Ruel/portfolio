<?php

namespace App\Http\Requests\Admin;

use Illuminate\Contracts\Validation\ValidationRule;

/**
 * Textes du profil : identité, accroche, biographie et disponibilité.
 */
class ProfileRequest extends AdminRequest
{
    protected function prepareForValidation(): void
    {
        $this->merge(['bio' => $this->cleanList('bio')]);
    }

    /**
     * Get the validation rules that apply to the request.
     *
     * @return array<string, ValidationRule|array<mixed>|string>
     */
    public function rules(): array
    {
        return [
            'name' => ['required', 'string', 'max:255'],
            'role' => ['required', 'string', 'max:255'],
            'school' => ['required', 'string', 'max:255'],
            'availability' => ['required', 'string', 'max:255'],
            'email' => ['required', 'string', 'email', 'max:255'],
            'tagline' => ['required', 'string', 'max:500'],
            'bio' => ['required', 'list', 'min:1', 'max:5'],
            'bio.*' => ['string', 'max:1500'],
            'anecdote' => ['nullable', 'string', 'max:500'],
            'rhythm' => ['nullable', 'string', 'max:255'],
        ];
    }
}
