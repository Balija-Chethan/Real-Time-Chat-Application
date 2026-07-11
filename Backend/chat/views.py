import json
from django.http import JsonResponse
from django.views.decorators.csrf import csrf_exempt
from django.views.decorators.http import require_http_methods
from .models import User


@csrf_exempt
@require_http_methods(["POST"])
def register_user(request):
    try:
        data = json.loads(request.body)
        required_fields = ['full_name', 'username', 'email', 'password']
        for field in required_fields:
            if field not in data:
                return JsonResponse({'error': f'{field} is required'}, status=400)

        if User.objects.filter(username=data['username']).exists():
            return JsonResponse({'error': 'Username already exists'}, status=400)
        if User.objects.filter(email=data['email']).exists():
            return JsonResponse({'error': 'Email already exists'}, status=400)

        user = User.objects.create(
            full_name=data['full_name'],
            username=data['username'],
            email=data['email'],
            password=data['password'],
            profile_image=data.get('profile_image', ''),
        )
        return JsonResponse({'message': 'User registered successfully', 'user': user.to_dict()}, status=201)
    except json.JSONDecodeError:
        return JsonResponse({'error': 'Invalid JSON'}, status=400)


@csrf_exempt
@require_http_methods(["GET"])
def get_users(request):
    users = User.objects.all().values()
    return JsonResponse(list(users), safe=False)


@csrf_exempt
@require_http_methods(["PUT"])
def update_user(request, id):
    try:
        data = json.loads(request.body)
        user = User.objects.get(user_id=id)
        user.full_name = data.get('full_name', user.full_name)
        user.username = data.get('username', user.username)
        user.email = data.get('email', user.email)
        user.password = data.get('password', user.password)
        user.profile_image = data.get('profile_image', user.profile_image)
        user.save()
        return JsonResponse({'message': 'User updated successfully', 'user': user.to_dict()})
    except User.DoesNotExist:
        return JsonResponse({'error': 'User not found'}, status=404)
    except json.JSONDecodeError:
        return JsonResponse({'error': 'Invalid JSON'}, status=400)


@csrf_exempt
@require_http_methods(["DELETE"])
def delete_user(request, id):
    try:
        user = User.objects.get(user_id=id)
        user.delete()
        return JsonResponse({'message': 'User deleted successfully'})
    except User.DoesNotExist:
        return JsonResponse({'error': 'User not found'}, status=404)
