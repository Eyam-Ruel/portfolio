<?php

namespace App\Http\Requests;

use Illuminate\Contracts\Validation\ValidationRule;
use Illuminate\Foundation\Http\FormRequest;

/**
 * Formulaire de contact public. Les règles reprennent celles du front (lib/validate.ts).
 */
class ContactRequest extends FormRequest
{
    /**
     * Le formulaire de contact est public.
     */
    public function authorize(): bool
    {
        return true;
    }

    /**
     * Get the validation rules that apply to the request.
     * Les caractères de contrôle sont refusés dans les champs repris en en-tête du mail (nom, objet).
     *
     * @return array<string, ValidationRule|array<mixed>|string>
     */
    public function rules(): array
    {
        return [
            'name' => ['required', 'string', 'min:2', 'max:100', 'not_regex:/[\x00-\x1F\x7F]/'],
            'email' => ['required', 'string', 'email', 'max:255'],
            'subject' => ['required', 'string', 'max:150', 'not_regex:/[\x00-\x1F\x7F]/'],
            'message' => ['required', 'string', 'min:10', 'max:5000'],
            'website' => ['nullable', 'string'],
        ];
    }

    /**
     * Get custom messages for validator errors.
     *
     * @return array<string, string>
     */
    public function messages(): array
    {
        return [
            'name.required' => 'Indiquez votre nom (2 caractères minimum).',
            'name.min' => 'Indiquez votre nom (2 caractères minimum).',
            'name.not_regex' => 'Le nom contient des caractères non autorisés.',
            'email.required' => 'Indiquez une adresse e-mail valide, ex. nom@domaine.fr.',
            'email.email' => 'Indiquez une adresse e-mail valide, ex. nom@domaine.fr.',
            'subject.required' => "Indiquez l'objet de votre message.",
            'subject.not_regex' => "L'objet contient des caractères non autorisés.",
            'message.required' => 'Votre message doit contenir au moins 10 caractères.',
            'message.min' => 'Votre message doit contenir au moins 10 caractères.',
        ];
    }

    /**
     * Le champ « website » est invisible pour les humains : s'il est rempli, c'est un robot.
     */
    public function isFromBot(): bool
    {
        return $this->filled('website');
    }
}
