using BackendAssest.Dtos;

namespace BackendAssest.Services
{
    public interface IContactService
    {
        Task<List<ContactDto>> GetByClientAsync(int clientId);
        Task<ContactDto> CreateAsync(CreateContactDto dto);
        Task UpdateAsync(int id, UpdateContactDto dto);
        Task DeleteAsync(int id);
    }
}
