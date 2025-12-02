using BackendAssest.Db;
using BackendAssest.Dtos;
using BackendAssest.Models;
using Microsoft.EntityFrameworkCore;

namespace BackendAssest.Services
{
    public class ContactService : IContactService
    {
        private readonly AppDbContext _context;

        public ContactService(AppDbContext context)
        {
            _context = context;
        }

        public async Task<List<ContactDto>> GetByClientAsync(int clientId)
        {
            var existsClient = await _context.Clients
                .AnyAsync(c => c.ClientId == clientId);

            if (!existsClient)
                throw new Exception("Cliente no encontrado");

            return await _context.Contacts
                .AsNoTracking()
                .Where(c => c.ClientId == clientId)
                .Select(c => new ContactDto
                {
                    ContactId = c.ContactId,
                    ClientId = c.ClientId,
                    FirstName = c.FirstName,
                    LastName = c.LastName,
                    Country = c.Country,
                    Dpi = c.Dpi,
                    Email = c.Email,
                    Phone = c.Phone
                })
                .ToListAsync();
        }

        public async Task<ContactDto> CreateAsync(CreateContactDto dto)
        {
            var existsClient = await _context.Clients
                .AnyAsync(c => c.ClientId == dto.ClientId);

            if (!existsClient)
                throw new Exception("Cliente no encontrado");

            var contact = new Contact
            {
                ClientId = dto.ClientId,
                FirstName = dto.FirstName,
                LastName = dto.LastName,
                Country = dto.Country,
                Dpi = dto.Dpi,
                Email = dto.Email,
                Phone = dto.Phone,
                CreatedAt = DateTime.UtcNow
            };

            _context.Contacts.Add(contact);
            await _context.SaveChangesAsync();

            return new ContactDto
            {
                ContactId = contact.ContactId,
                ClientId = contact.ClientId,
                FirstName = contact.FirstName,
                LastName = contact.LastName,
                Country = contact.Country,
                Dpi = contact.Dpi,
                Email = contact.Email,
                Phone = contact.Phone
            };
        }

        public async Task UpdateAsync(int id, UpdateContactDto dto)
        {
            var contact = await _context.Contacts.FindAsync(id);
            if (contact == null)
                throw new Exception("Contacto no encontrado");

            contact.FirstName = dto.FirstName;
            contact.LastName = dto.LastName;
            contact.Country = dto.Country;
            contact.Dpi = dto.Dpi;
            contact.Email = dto.Email;
            contact.Phone = dto.Phone;

            await _context.SaveChangesAsync();
        }

        public async Task DeleteAsync(int id)
        {
            var contact = await _context.Contacts.FindAsync(id);
            if (contact == null)
                throw new Exception("Contacto no encontrado");

            _context.Contacts.Remove(contact);
            await _context.SaveChangesAsync();
        }
    }
}
