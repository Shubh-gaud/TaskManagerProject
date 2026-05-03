public class TaskItem
{
    public int Id { get; set; }
    public string Title { get; set; }
    public string Status { get; set; }
    public int AssignedTo { get; set; }
    public int ProjectId { get; set; }
    public DateTime DueDate { get; set; }
}