using BackendAssest.Db;
using BackendAssest.Dtos;
using BackendAssest.Models;
using Microsoft.EntityFrameworkCore;

namespace BackendAssest.Services
{
    public class ClientService : IClientService
    {
        private readonly AppDbContext _context;

        public ClientService(AppDbContext context)
        {
            _context = context;
        }

        public async Task<List<ClientDto>> GetAllAsync()
        {
            return await _context.Clients
                .AsNoTracking()
                .Select(c => new ClientDto
                {
                    ClientId = c.ClientId,
                    FullName = c.FullName,
                    Adress = c.Adress,
                    Country = c.Country,
                    Dpi = c.Dpi,
                    Email = c.Email,
                    Phone = c.Phone
                })
                .ToListAsync();
        }

        public async Task<ClientDto> GetByIdAsync(int id)
        {
            var c = await _context.Clients
                .AsNoTracking()
                .FirstOrDefaultAsync(x => x.ClientId == id);

            if (c == null)
                throw new Exception("Cliente no encontrado");

            return new ClientDto
            {
                ClientId = c.ClientId,
                FullName = c.FullName,
                Adress = c.Adress,
                Country = c.Country,
                Dpi = c.Dpi,
                Email = c.Email,
                Phone = c.Phone
            };
        }

        public async Task<ClientDto> CreateAsync(CreateClientDto dto)
        {
            var exists = await _context.Clients
                .AnyAsync(c => c.Dpi == dto.Dpi);

            if (exists)
                throw new Exception("Ya existe un cliente con ese DPI");

            var client = new Client
            {
                FullName = dto.FullName,
                Adress = dto.Adress,
                Country = dto.Country,
                Dpi = dto.Dpi,
                Email = dto.Email,
                Phone = dto.Phone,
                CreatedAt = DateTime.UtcNow
            };

            _context.Clients.Add(client);
            await _context.SaveChangesAsync();

            return new ClientDto
            {
                ClientId = client.ClientId,
                FullName = client.FullName,
                Adress = client.Adress,
                Country = client.Country,
                Dpi = client.Dpi,
                Email = client.Email,
                Phone = client.Phone
            };
        }

        public async Task UpdateAsync(int id, UpdateClientDto dto)
        {
            var client = await _context.Clients.FindAsync(id);
            if (client == null)
                throw new Exception("Cliente no encontrado");

            var exists = await _context.Clients
                .AnyAsync(c => c.Dpi == dto.Dpi && c.ClientId != id);

            if (exists)
                throw new Exception("Ya existe otro cliente con ese DPI");

            client.FullName = dto.FullName;
            client.Adress = dto.Adress;
            client.Country = dto.Country;
            client.Dpi = dto.Dpi;
            client.Email = dto.Email;
            client.Phone = dto.Phone;

            await _context.SaveChangesAsync();
        }

        public async Task DeleteAsync(int id)
        {
            var client = await _context.Clients.FindAsync(id);
            if (client == null)
                throw new Exception("Cliente no encontrado");

            _context.Clients.Remove(client);
            await _context.SaveChangesAsync();
        }
    }
}
