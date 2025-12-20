<?php

namespace App\Providers;

use App\Models\MapRoute;
use App\Policies\MapRoutePolicy;
use Illuminate\Foundation\Support\Providers\AuthServiceProvider as ServiceProvider;

class AuthServiceProvider extends ServiceProvider
{
    protected $policies = [
        MapRoute::class => MapRoutePolicy::class,
    ];
}
