from django.contrib import admin
from .models import Ticket


@admin.register(Ticket)
class TicketAdmin(admin.ModelAdmin):

    list_display = (
        'id',
        'title',
        'priority',
        'status',
        'assignee',
        'site',
        'created_at',
    )

    list_filter = (
        'status',
        'priority',
        'site',
    )

    search_fields = (
        'title',
        'description',
        'assignee',
    )

    ordering = ('-created_at',)
