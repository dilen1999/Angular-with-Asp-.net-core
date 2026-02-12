using Microsoft.AspNetCore.Mvc;
using SampleApp.Data;

namespace SampleApp.Controllers
{
    [ApiController]
    [Route("api/")]
    public class TransactionController : ControllerBase
    {
        private readonly AppDbContext _context;
        public TransactionController(AppDbContext context)
        {
            _context = context;
        }

        [HttpGet("transactions")]
        public IActionResult GetTransactions()
        {
            var transactions = _context.Transactions.ToList();
            return Ok(transactions);
        }
    }
}
