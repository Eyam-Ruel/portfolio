<?php

namespace App\Http\Requests\Admin;

use App\Enums\SkillIllustration;
use Illuminate\Contracts\Validation\ValidationRule;
use Illuminate\Validation\Rule;

class SkillGroupRequest extends AdminRequest
{
    protected function prepareForValidation(): void
    {
        $this->merge(['skills' => $this->cleanList('skills')]);
    }

    /**
     * Get the validation rules that apply to the request.
     *
     * @return array<string, ValidationRule|array<mixed>|string>
     */
    public function rules(): array
    {
        return [
            'name' => ['required', 'string', 'max:100'],
            'illustration' => ['required', Rule::enum(SkillIllustration::class)],
            'skills' => ['required', 'list', 'min:1', 'max:30'],
            'skills.*' => ['string', 'max:50', 'distinct:ignore_case'],
        ];
    }
}
