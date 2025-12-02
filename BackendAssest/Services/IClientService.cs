using BackendAssest.Dtos;

namespace BackendAssest.Services
{
    public interface IClientService
    {
        Task<List<ClientDto>> GetAllAsync();
        Task<ClientDto> GetByIdAsync(int id);
        Task<ClientDto> CreateAsync(CreateClientDto dto);
        Task UpdateAsync(int id, UpdateClientDto dto);
        Task DeleteAsync(int id);
    }
}
