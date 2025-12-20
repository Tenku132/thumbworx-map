<?php

namespace App\Providers;

use App\Models\MapRoute;
use App\Policies\MapRoutePolicy;
use Illuminate\Support\Facades\Gate;
use Illuminate\Support\ServiceProvider;

class AppServiceProvider extends ServiceProvider
{
    public function register(): void
    {
        //
    }

    // public function boot(): void
    // {
    //     Gate::policy(MapRoute::class, MapRoutePolicy::class);
    // }
}
