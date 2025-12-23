<?php

namespace Database\Seeders;

use App\Models\Professeur;
use Illuminate\Database\Seeder;
use Illuminate\Support\Facades\Hash;

class ProfesseurSeeder extends Seeder
{
    public function run(): void
    {
        // Test Professor
        Professeur::create([
            'name' => 'Dr. Smith',
            'matricule' => 'P12345',
            'password' => Hash::make('password'),
        ]);

        Professeur::factory()->count(5)->create();
    }
}
