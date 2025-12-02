namespace BackendAssest.Dtos {
    public class RegisterUserDto {
        public string UserName { get; set; }  = null!;
        public string FirstName { get; set; }  = null!;
        public string LastName { get; set; }  = null!;
        public string Email { get; set; }  = null!;
        public string Password { get; set; }  = null!;
        public string Password2 { get; set; }  = null!;
    }

    public class LoginDto {
        public string Email { get; set; } = null!;
        public string Password { get; set; } = null!;
    }

    public class UserDto {
        public int UserId { get; set; }
        public string UserName { get; set; } = null!;
        public string Email { get; set; } = null!;
        public string Token { get; set; } = null!;
    }
}