namespace BackendAssest.Dtos {
    public class ClientDto {
        public int ClientId { get; set; }
        public string FullName { get; set; }  = null!; 
        public string Adress { get; set; }  = null!; 
        public string Country { get; set; }  = null!; 
        public string Dpi { get; set; }  = null!; 
        public string Email { get; set; }  = null!; 
        public string Phone { get; set; }  = null!; 
    }

    public class CreateClientDto {
        public string FullName { get; set; }  = null!; 
        public string Adress { get; set; }  = null!; 
        public string Country { get; set; }  = null!; 
        public string Dpi { get; set; }  = null!; 
        public string Email { get; set; }  = null!; 
        public string Phone { get; set; }  = null!; 
    }

    public class UpdateClientDto {
        public string FullName { get; set; }  = null!; 
        public string Adress { get; set; }  = null!; 
        public string Country { get; set; }  = null!; 
        public string Dpi { get; set; }  = null!; 
        public string Email { get; set; }  = null!; 
        public string Phone { get; set; }  = null!; 
    }
}