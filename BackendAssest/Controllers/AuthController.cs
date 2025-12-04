using BackendAssest.Dtos;
using BackendAssest.Services;
using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Mvc;

namespace BackendAssest.Controllers
{
    [ApiController]
    [Route("api/[controller]")]
    public class AuthController : ControllerBase
    {
        private readonly IAuthService _auth;

        public AuthController(IAuthService auth)
        {
            _auth = auth;
        }

        [HttpPost("register")]
        public async Task<IActionResult> Register(RegisterUserDto dto)
        {
            try {
                var result = await _auth.RegisterAsync(dto);
                return Ok(new { ok = true, data = result });
            } catch(Exception e) {
                return BadRequest(new { ok = false, msg = e.Message });
            }
        }

        [HttpPost("login")]
        public async Task<IActionResult> Login(LoginDto dto)
        {
            try {
                var result = await _auth.LoginAsync(dto);
                return Ok(new { ok = true, data = result });
            } catch(Exception e) {
                return Unauthorized(new { ok = false, msg = e.Message });
            }
        }

        [HttpGet("renew")]
        [Authorize]
        public async Task<IActionResult> Renew()
        {
            try
            {
                var idClaim = User.FindFirst("id");
                if (idClaim == null)
                {
                    return Unauthorized(new { ok = false, msg = "Token inválido" });
                }

                var userId = int.Parse(idClaim.Value);

                var result = await _auth.RenewAsync(userId);

                return Ok(new { ok = true, data = result });
            }
            catch (Exception e)
            {
                return Unauthorized(new { ok = false, msg = e.Message });
            }
        }
    }
}
