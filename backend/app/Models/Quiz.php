<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;

class Quiz extends Model
{
    use HasFactory;

    protected $table = 'quizzes'; // Ensure correct table name

    protected $fillable = [
        'professor_id',
        'title',
        'module',
        'group_name',
        'duration',
    ];

    public function professor()
    {
        return $this->belongsTo(Professeur::class, 'professor_id');
    }

    // Quiz has many questions
    public function questions()
    {
        return $this->hasMany(Question::class);
    }

    public function results()
    {
        return $this->hasMany(Result::class);
    }
}
