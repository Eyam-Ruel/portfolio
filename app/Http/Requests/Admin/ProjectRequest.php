<?php

namespace App\Http\Requests\Admin;

use App\Models\Project;
use Illuminate\Contracts\Validation\ValidationRule;
use Illuminate\Support\Str;
use Illuminate\Validation\Rule;

class ProjectRequest extends AdminRequest
{
    /**
     * Génère le slug depuis le titre s'il est vide, et nettoie les listes.
     */
    protected function prepareForValidation(): void
    {
        $slug = trim((string) $this->input('slug'));

        $this->merge([
            'slug' => Str::slug($slug !== '' ? $slug : (string) $this->input('title')),
            'stack' => $this->cleanList('stack'),
            'skills' => $this->cleanList('skills'),
        ]);
    }

    /**
     * Get the validation rules that apply to the request.
     *
     * @return array<string, ValidationRule|array<mixed>|string>
     */
    public function rules(): array
    {
        return [
            'title' => ['required', 'string', 'max:255'],
            'slug' => ['required', 'string', 'max:255', 'regex:/^[a-z0-9]+(?:-[a-z0-9]+)*$/', Rule::unique(Project::class)->ignore($this->project())],
            'summary' => ['required', 'string', 'max:500'],
            'url' => ['nullable', 'string', 'url:https,http', 'max:255'],
            'started_on' => ['required', 'date_format:Y-m'],
            'ended_on' => ['nullable', 'date_format:Y-m', 'after_or_equal:started_on'],
            'is_featured' => ['required', 'boolean'],
            'is_visible' => ['required', 'boolean'],
            'stack' => ['list', 'max:12'],
            'stack.*' => ['string', 'max:50', 'distinct:ignore_case'],
            'skills' => ['list', 'max:8'],
            'skills.*' => ['string', 'max:80', 'distinct:ignore_case'],
            'image' => ['nullable', 'image', 'mimes:jpg,jpeg,png,webp', 'max:5120', 'dimensions:max_width=8000,max_height=8000'],
            'remove_image' => ['boolean'],
            'image_alt' => [Rule::requiredIf($this->willHaveImage()), 'nullable', 'string', 'max:255'],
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
            'slug.regex' => 'Le slug ne doit contenir que des minuscules, des chiffres et des tirets.',
            'slug.unique' => 'Ce slug est déjà utilisé par un autre projet.',
            'started_on.date_format' => 'Choisissez un mois de début.',
            'ended_on.date_format' => 'Choisissez un mois de fin.',
            'ended_on.after_or_equal' => 'La date de fin doit être postérieure ou égale à la date de début.',
            'image.max' => "L'image ne doit pas dépasser 5 Mo.",
            'image_alt.required' => "Décrivez l'image pour les lecteurs d'écran.",
        ];
    }

    /**
     * Champs du projet à enregistrer : les dates « AAAA-MM » deviennent le premier jour du mois.
     *
     * @return array<string, mixed>
     */
    public function projectAttributes(): array
    {
        $data = $this->safe()->only(['title', 'slug', 'summary', 'url', 'is_featured', 'is_visible', 'image_alt']);

        return [
            ...$data,
            'started_on' => $this->validated('started_on').'-01',
            'ended_on' => $this->validated('ended_on') ? $this->validated('ended_on').'-01' : null,
            'image_alt' => $this->willHaveImage() ? $data['image_alt'] : null,
        ];
    }

    /**
     * Le projet aura une image après l'enregistrement : nouvelle image envoyée, ou image actuelle conservée.
     */
    public function willHaveImage(): bool
    {
        return $this->hasFile('image')
            || ($this->project()?->image_path !== null && ! $this->boolean('remove_image'));
    }

    public function project(): ?Project
    {
        return $this->route('project');
    }
}
