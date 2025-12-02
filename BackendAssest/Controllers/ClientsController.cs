using BackendAssest.Dtos;
using BackendAssest.Services;
using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Mvc;

namespace BackendAssest.Controllers
{
    [ApiController]
    [Route("api/[controller]")]
    [Authorize]
    public class ClientsController : ControllerBase
    {
        private readonly IClientService _clients;

        public ClientsController(IClientService clients)
        {
            _clients = clients;
        }

        [HttpGet]
        public async Task<IActionResult> GetAll()
        {
            var list = await _clients.GetAllAsync();
            return Ok(new { ok = true, data = list });
        }

        [HttpGet("{id:int}")]
        public async Task<IActionResult> GetById(int id)
        {
            try
            {
                var client = await _clients.GetByIdAsync(id);
                return Ok(new { ok = true, data = client });
            }
            catch (Exception ex)
            {
                return NotFound(new { ok = false, msg = ex.Message });
            }
        }

        [HttpPost]
        public async Task<IActionResult> Create(CreateClientDto dto)
        {
            try
            {
                var created = await _clients.CreateAsync(dto);
                return Ok(new { ok = true, msg = "Cliente creado exitosamente" });
            }
            catch (Exception ex)
            {
                return BadRequest(new { ok = false, msg = ex.Message });
            }
        }

        [HttpPut("{id:int}")]
        public async Task<IActionResult> Update(int id, UpdateClientDto dto)
        {
            try
            {
                await _clients.UpdateAsync(id, dto);
                return Ok(new { ok = true, msg = "Cliente actualizado exitosamente" });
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
                await _clients.DeleteAsync(id);
                return Ok(new { ok = true, msg = "Cliente eliminado exitosamente" });
            }
            catch (Exception ex)
            {
                return BadRequest(new { ok = false, msg = ex.Message });
            }
        }
    }
}
