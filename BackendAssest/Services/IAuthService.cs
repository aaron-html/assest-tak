using System;
using BackendAssest.Dtos;

namespace BackendAssest.Services {
    public interface IAuthService {
        Task<UserDto?> RegisterAsync(RegisterUserDto dto);
        Task<UserDto?> LoginAsync(LoginDto dto);
    }
}