<?php

namespace Database\Seeders;

use App\Models\User;
use Illuminate\Database\Seeder;
use Illuminate\Support\Facades\Hash;

class UserSeeder extends Seeder
{
    public function run(): void
    {
        // Test Student
        User::create([
            'name' => 'John Doe',
            'matricule' => 'E12345',
            'password' => Hash::make('password'),
            'group_name' => 'GI2-A',
        ]);

        User::factory()->count(10)->create();
    }
}
