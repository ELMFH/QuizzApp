<?php

namespace App\Models;

use Illuminate\Foundation\Auth\User as Authenticatable;
use Illuminate\Notifications\Notifiable;
use Laravel\Sanctum\HasApiTokens;
use Illuminate\Database\Eloquent\Factories\HasFactory;

class User extends Authenticatable
{
    use HasApiTokens, HasFactory, Notifiable;

    protected $fillable = [
        'matricule',
        'name',
        'email',
        'password',
        'group_name',
    ];

    protected $hidden = [
        'password',
        'remember_token',
    ];

    public function results()
    {
        return $this->hasMany(Result::class);
    }
}
