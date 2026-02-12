namespace SampleApp.Models
{
    public class Transaction
    {
        public int TransactionId { get; set; }
        public string Title { get; set; }
        public decimal Amount { get; set; }
        public DateTime Date { get; set; }
        public string Type { get; set; }


        public int UserId { get; set; }

        public User User { get; set; }

    }
}
