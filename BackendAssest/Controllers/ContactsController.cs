using BackendAssest.Dtos;
using BackendAssest.Services;
using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Mvc;

namespace BackendAssest.Controllers
{
    [ApiController]
    [Route("api/[controller]")]
    [Authorize]
    public class ContactsController : ControllerBase
    {
        private readonly IContactService _contacts;

        public ContactsController(IContactService contacts)
        {
            _contacts = contacts;
        }

        [HttpGet]
        public async Task<IActionResult> GetByClient([FromQuery] int clientId)
        {
            try
            {
                var list = await _contacts.GetByClientAsync(clientId);
                return Ok(new { ok = true, data = list });
            }
            catch (Exception ex)
            {
                return BadRequest(new { ok = false, msg = ex.Message });
            }
        }

        [HttpPost]
        public async Task<IActionResult> Create(CreateContactDto dto)
        {
            try
            {
                var created = await _contacts.CreateAsync(dto);
                return Ok(new { ok = true, msg = "Contacto creado exitosamente" });
            }
            catch (Exception ex)
            {
                return BadRequest(new { ok = false, msg = ex.Message });
            }
        }

        [HttpPut("{id:int}")]
        public async Task<IActionResult> Update(int id, UpdateContactDto dto)
        {
            try
            {
                await _contacts.UpdateAsync(id, dto);
                return Ok(new { ok = true, msg = "Contacto actualizado exitosamente" });
            }
            catch (Exception ex)
            {
                return BadRequest(new { ok = false, msg = ex.Message });
            }
        }

        [HttpDelete("{id:int}")]
        public async Task<IActionResult> Delete(int id)
        {
            try
            {
                await _contacts.DeleteAsync(id);
                return Ok(new { ok = true, msg = "Contacto eliminado exitosamente" });
            }
            catch (Exception ex)
            {
                return BadRequest(new { ok = false, msg = ex.Message });
            }
        }
    }
}
