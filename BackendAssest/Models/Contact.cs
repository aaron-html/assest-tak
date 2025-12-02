using System;

namespace BackendAssest.Models {
    public class Contact {
        public int ContactId { get; set; }
        public int ClientId { get; set; }
        public string FirstName { get; set; }  = null!;
        public string LastName { get; set; }  = null!;
        public string Country { get; set; }  = null!;
        public string Dpi { get; set; }  = null!;
        public string Email { get; set; }  = null!;
        public string Phone { get; set; }  = null!;
        public DateTime CreatedAt { get; set; }

        public Client Client { get; set; } = null!;
    }
}