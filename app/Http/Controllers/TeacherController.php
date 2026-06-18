<?php

namespace App\Http\Controllers;

use App\Models\Teacher;
use App\Models\Classroom;
use Illuminate\Http\Request;
use Inertia\Inertia;

class TeacherController extends Controller
{
    public function index()
    {
        $teachers = Teacher::with('classroom')->get();
        return Inertia::render('Teachers/Index', ['teachers' => $teachers]);
    }

    public function create()
    {
        $classrooms = Classroom::all();
        return Inertia::render('Teachers/Create', ['classrooms' => $classrooms]);
    }

    public function store(Request $request)
    {
        $validated = $request->validate([
            'name' => 'required|string|max:255',
            'email' => 'required|email|unique:teachers,email',
            'phone' => 'nullable|string|max:20',
            'specialization' => 'nullable|string|max:100',
            'classroom_id' => 'required|exists:classrooms,id',
        ]);

        Teacher::create($validated);
        return redirect()->route('teachers.index');
    }

    public function edit(Teacher $teacher)
    {
        $classrooms = Classroom::all();
        return Inertia::render('Teachers/Edit', [
            'teacher' => $teacher,
            'classrooms' => $classrooms,
        ]);
    }

    public function update(Request $request, Teacher $teacher)
    {
        $validated = $request->validate([
            'name' => 'required|string|max:255',
            'email' => 'required|email|unique:teachers,email,' . $teacher->id,
            'phone' => 'nullable|string|max:20',
            'specialization' => 'nullable|string|max:100',
            'classroom_id' => 'required|exists:classrooms,id',
        ]);

        $teacher->update($validated);
        return redirect()->route('teachers.index');
    }

    public function destroy(Teacher $teacher)
    {
        $teacher->delete();
        return redirect()->route('teachers.index');
    }
}