<?php

use Illuminate\Support\Facades\Schedule;

// Keep sitemap.xml current with newly published guides.
Schedule::command('generate:sitemap')->dailyAt('02:00');
