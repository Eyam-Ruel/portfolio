<?php

namespace App\Http\Controllers\Admin;

use App\Http\Controllers\Controller;
use App\Http\Requests\Admin\ExpertiseRequest;
use App\Models\Expertise;
use Illuminate\Http\RedirectResponse;
use Inertia\Inertia;
use Inertia\Response;

class ExpertiseController extends Controller
{
    public function index(): Response
    {
        return Inertia::render('Admin/Expertises/Index', [
            'expertises' => Expertise::ordered()->get(),
        ]);
    }

    public function create(): Response
    {
        return Inertia::render('Admin/Expertises/Form', ['expertise' => null]);
    }

    public function store(ExpertiseRequest $request): RedirectResponse
    {
        Expertise::create($request->validated());

        Inertia::flash('success', 'Expertise ajoutée.');

        return to_route('admin.expertises.index');
    }

    public function edit(Expertise $expertise): Response
    {
        return Inertia::render('Admin/Expertises/Form', ['expertise' => $expertise]);
    }

    public function update(ExpertiseRequest $request, Expertise $expertise): RedirectResponse
    {
        $expertise->update($request->validated());

        Inertia::flash('success', 'Expertise mise à jour.');

        return to_route('admin.expertises.index');
    }

    public function destroy(Expertise $expertise): RedirectResponse
    {
        $expertise->delete();

        Inertia::flash('success', 'Expertise supprimée.');

        return to_route('admin.expertises.index');
    }
}
