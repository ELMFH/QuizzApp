<?php

namespace Database\Factories;

use App\Models\Professeur;
use Illuminate\Database\Eloquent\Factories\Factory;
use Illuminate\Support\Str;

class ProfesseurFactory extends Factory
{
    protected $model = Professeur::class;

    public function definition()
    {
        return [
            'name' => $this->faker->name(),
            'matricule' => $this->faker->unique()->numerify('PROF###'),
            'password' => '$2y$10$92IXUNpkjO0rOQ5byMi.Ye4oKoEa3Ro9llC/.og/at2.uheWG/igi', // password
        ];
    }
}
