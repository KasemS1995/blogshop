using BlogApi.DTOs;

namespace BlogApi.Interfaces;

public interface IAuthService
{
    AuthResponseDto Register(RegisterRequestDto request);
    AuthResponseDto Login(LoginRequestDto request);
}
