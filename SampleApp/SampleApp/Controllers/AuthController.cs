using Microsoft.AspNetCore.Mvc;
using SampleApp.Data;
using SampleApp.DTOs;
using SampleApp.Models;

namespace SampleApp.Controllers
{
    [ApiController]
    [Route("api/[controller]")]
    public class AuthController : ControllerBase
    {
        private readonly AppDbContext _context;
        public AuthController(AppDbContext context)
        {
            _context = context;
        }

        [HttpPost]
        public IActionResult Register(LoginDto loginDto)
        {
            var user = new User
            {
                UserName = loginDto.Username,
                PasswordHash = loginDto.Password
            };

            _context.Users.Add(user);
            _context.SaveChanges();

            return Ok("User Created");

        }

        [HttpPost("login")]
        public IActionResult login(LoginDto loginDto)
        {
            var user = _context.Users.FirstOrDefault(u => u.UserName == loginDto.Username && u.PasswordHash == loginDto.Password);
            if (user == null)
            {
                return Unauthorized("Invalid credentials");
            }
            return Ok("Login successful");
        }
    }
}
