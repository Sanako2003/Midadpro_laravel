<?php

namespace App\Http\Controllers;

use App\Models\Student;
use App\Models\Classroom;
use Illuminate\Http\Request;
use Inertia\Inertia;

class StudentController extends Controller
{
    public function index()
    {
        $students = Student::with('classroom')->get();
        return Inertia::render('Students/Index', ['students' => $students]);
    }

    public function create()
    {
        $classrooms = Classroom::all();
        return Inertia::render('Students/Create', ['classrooms' => $classrooms]);
    }

    public function store(Request $request)
    {
        $validated = $request->validate([
            'name' => 'required|string|max:255',
            'email' => 'required|email|unique:students,email',
            'birth_date' => 'nullable|date',
            'phone' => 'nullable|string|max:20',
            'classroom_id' => 'required|exists:classrooms,id',
        ]);

        Student::create($validated);
        return redirect()->route('students.index');
    }

    public function edit(Student $student)
    {
        $classrooms = Classroom::all();
        return Inertia::render('Students/Edit', [
            'student' => $student,
            'classrooms' => $classrooms,
        ]);
    }

    public function update(Request $request, Student $student)
    {
        $validated = $request->validate([
            'name' => 'required|string|max:255',
            'email' => 'required|email|unique:students,email,' . $student->id,
            'birth_date' => 'nullable|date',
            'phone' => 'nullable|string|max:20',
            'classroom_id' => 'required|exists:classrooms,id',
        ]);

        $student->update($validated);
        return redirect()->route('students.index');
    }

    public function destroy(Student $student)
    {
        $student->delete();
        return redirect()->route('students.index');
    }
}