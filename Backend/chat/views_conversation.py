import json
from django.http import JsonResponse
from django.views.decorators.csrf import csrf_exempt
from django.views.decorators.http import require_http_methods
from django.db.models import Q
from .models import Chat


@csrf_exempt
@require_http_methods(["GET"])
def get_all_conversations(request):
    messages = Chat.objects.all().order_by('sent_at')
    conversations = {}
    for msg in messages:
        pair = tuple(sorted([msg.sender, msg.receiver]))
        key = f"{pair[0]}_{pair[1]}"
        if key not in conversations:
            conversations[key] = []
        conversations[key].append(msg.to_dict())

    result = []
    for key, msgs in conversations.items():
        usernames = key.split('_')
        result.append({
            'participants': list(usernames),
            'messages': msgs,
        })
    return JsonResponse(result, safe=False)


@csrf_exempt
@require_http_methods(["GET"])
def get_conversation(request, username):
    messages = Chat.objects.filter(
        Q(sender=username) | Q(receiver=username)
    ).order_by('sent_at')

    conversations = {}
    for msg in messages:
        other = msg.receiver if msg.sender == username else msg.sender
        if other not in conversations:
            conversations[other] = []
        conversations[other].append(msg.to_dict())

    result = []
    for user, msgs in conversations.items():
        result.append({
            'with_user': user,
            'messages': msgs,
        })
    return JsonResponse(result, safe=False)
