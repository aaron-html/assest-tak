namespace BackendAssest.Dtos {
    public class ContactDto {
        public int ClientId { get; set; }
        public int ContactId { get; set; }
        public string FirstName { get; set; } = null!;
        public string LastName { get; set; } = null!;
        public string Country { get; set; }  = null!;
        public string Dpi { get; set; }  = null!;
        public string Email { get; set; }  = null!;
        public string Phone { get; set; }  = null!;
    }

    public class CreateContactDto {
        public int ClientId { get; set; }
        public string FirstName { get; set; } = null!;
        public string LastName { get; set; } = null!;
        public string Country { get; set; }  = null!;
        public string Dpi { get; set; }  = null!;
        public string Email { get; set; }  = null!;
        public string Phone { get; set; }  = null!;
    }

    public class UpdateContactDto {
        public int ClientId { get; set; }
        public string FirstName { get; set; } = null!;
        public string LastName { get; set; } = null!;
        public string Country { get; set; }  = null!;
        public string Dpi { get; set; }  = null!;
        public string Email { get; set; }  = null!;
        public string Phone { get; set; }  = null!;
    }
}