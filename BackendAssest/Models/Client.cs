using System;

namespace BackendAssest.Models {
    public class Client {
        public int ClientId { get; set; }
        public string FullName { get; set; }  = null!; 
        public string Adress { get; set; }  = null!; 
        public string Country { get; set; }  = null!; 
        public string Dpi { get; set; }  = null!; 
        public string Email { get; set; }  = null!; 
        public string Phone { get; set; }  = null!; 
        public DateTime CreatedAt { get; set; }

        public ICollection<Contact> Contacts { get; set; } = new List<Contact>();
    }
}