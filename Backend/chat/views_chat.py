import json
from django.http import JsonResponse
from django.views.decorators.csrf import csrf_exempt
from django.views.decorators.http import require_http_methods
from django.db.models import Q
from .models import Chat


@csrf_exempt
@require_http_methods(["POST"])
def send_message(request):
    try:
        data = json.loads(request.body)
        required_fields = ['sender', 'receiver', 'message']
        for field in required_fields:
            if field not in data:
                return JsonResponse({'error': f'{field} is required'}, status=400)

        chat = Chat.objects.create(
            sender=data['sender'],
            receiver=data['receiver'],
            message=data['message'],
        )
        return JsonResponse({'message': 'Message sent successfully', 'chat': chat.to_dict()}, status=201)
    except json.JSONDecodeError:
        return JsonResponse({'error': 'Invalid JSON'}, status=400)


@csrf_exempt
@require_http_methods(["GET"])
def get_messages(request):
    messages = Chat.objects.all().order_by('sent_at').values()
    return JsonResponse(list(messages), safe=False)


@csrf_exempt
@require_http_methods(["PUT"])
def update_message(request, id):
    try:
        data = json.loads(request.body)
        chat = Chat.objects.get(chat_id=id)
        chat.message = data.get('message', chat.message)
        chat.save()
        return JsonResponse({'message': 'Message updated successfully', 'chat': chat.to_dict()})
    except Chat.DoesNotExist:
        return JsonResponse({'error': 'Message not found'}, status=404)
    except json.JSONDecodeError:
        return JsonResponse({'error': 'Invalid JSON'}, status=400)


@csrf_exempt
@require_http_methods(["DELETE"])
def delete_message(request, id):
    try:
        chat = Chat.objects.get(chat_id=id)
        chat.delete()
        return JsonResponse({'message': 'Message deleted successfully'})
    except Chat.DoesNotExist:
        return JsonResponse({'error': 'Message not found'}, status=404)
