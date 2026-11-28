<?php

namespace App\Http\Controllers\Admin;

use App\Http\Controllers\Controller;
use App\Http\Requests\Admin\ProjectRequest;
use App\Models\Project;
use App\Services\ImageStorage;
use Illuminate\Http\RedirectResponse;
use Illuminate\Support\Facades\DB;
use Inertia\Inertia;
use Inertia\Response;
use RuntimeException;
use Throwable;

class ProjectController extends Controller
{
    public function __construct(private readonly ImageStorage $images) {}

    /**
     * Tous les projets, visibles ou non, dans l'ordre du site.
     */
    public function index(): Response
    {
        return Inertia::render('Admin/Projects/Index', [
            'projects' => Project::query()
                ->with('technologies')
                ->orderByDesc('is_featured')
                ->orderByDesc('started_on')
                ->orderBy('position')
                ->get(),
        ]);
    }

    public function create(): Response
    {
        return Inertia::render('Admin/Projects/Form', ['project' => null]);
    }

    public function store(ProjectRequest $request): RedirectResponse
    {
        try {
            $image = $this->storeUploadedImage($request);
        } catch (RuntimeException $exception) {
            return back()->withErrors(['image' => $exception->getMessage()]);
        }

        $this->persist($request, new Project, $image);

        Inertia::flash('success', 'Projet ajouté.');

        return to_route('admin.projects.index');
    }

    public function edit(Project $project): Response
    {
        return Inertia::render('Admin/Projects/Form', [
            'project' => $project->load('technologies', 'skills'),
        ]);
    }

    /**
     * Met à jour le projet. L'ancienne image n'est supprimée du disque qu'une fois l'enregistrement réussi.
     */
    public function update(ProjectRequest $request, Project $project): RedirectResponse
    {
        try {
            $image = $this->storeUploadedImage($request);
        } catch (RuntimeException $exception) {
            return back()->withErrors(['image' => $exception->getMessage()]);
        }

        $previousImage = $project->image_path;
        $this->persist($request, $project, $image);

        if ($previousImage !== $project->image_path) {
            $this->images->delete($previousImage);
        }

        Inertia::flash('success', 'Projet mis à jour.');

        return to_route('admin.projects.index');
    }

    public function destroy(Project $project): RedirectResponse
    {
        $project->delete();
        $this->images->delete($project->image_path);

        Inertia::flash('success', 'Projet supprimé.');

        return to_route('admin.projects.index');
    }

    /**
     * @return array{path: string, width: int, height: int}|null
     *
     * @throws RuntimeException
     */
    private function storeUploadedImage(ProjectRequest $request): ?array
    {
        return $request->hasFile('image')
            ? $this->images->store($request->file('image'), Project::IMAGE_DIRECTORY)
            : null;
    }

    /**
     * Enregistre le projet, sa stack et ses compétences en une transaction.
     * En cas d'échec, la nouvelle image déjà écrite sur le disque est supprimée.
     *
     * @param  array{path: string, width: int, height: int}|null  $image
     */
    private function persist(ProjectRequest $request, Project $project, ?array $image): void
    {
        $project->fill($request->projectAttributes());

        if ($image !== null) {
            $project->fill(['image_path' => $image['path'], 'image_width' => $image['width'], 'image_height' => $image['height']]);
        } elseif (! $request->willHaveImage()) {
            $project->fill(['image_path' => null, 'image_width' => null, 'image_height' => null]);
        }

        try {
            DB::transaction(function () use ($request, $project): void {
                $project->save();
                $project->syncTechnologies($request->validated('stack'));
                $project->syncSkills($request->validated('skills'));
            });
        } catch (Throwable $exception) {
            $this->images->delete($image['path'] ?? null);

            throw $exception;
        }
    }
}
