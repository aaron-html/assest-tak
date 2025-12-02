using System;

namespace BackendAssest.Models
{
    public class User
    {
        public int UserId { get; set; }
        public string UserName { get; set; }  = null!;
        public string FirstName { get; set; }  = null!;
        public string LastName { get; set; }  = null!;
        public string Email { get; set; }  = null!;
        public byte[] Password { get; set; }  = null!;
        public DateTime CreatedAt { get; set; }
    }
}