using Microsoft.AspNetCore.Mvc;
using TaskManagerAPI.Data;
using TaskManagerAPI.Models;

namespace TaskManagerAPI.Controllers
{
    [ApiController]
    [Route("api/projects")]
    public class ProjectsController : ControllerBase
    {
        private readonly AppDbContext _context;

        public ProjectsController(AppDbContext context)
        {
            _context = context;
        }

        // 🔹 GET ALL PROJECTS
        [HttpGet]
        public IActionResult GetAll()
        {
            var projects = _context.Projects.ToList();
            return Ok(projects);
        }

        // 🔹 GET PROJECT BY ID
        [HttpGet("{id}")]
        public IActionResult GetById(int id)
        {
            var project = _context.Projects.Find(id);

            if (project == null)
                return NotFound("Project not found");

            return Ok(project);
        }

        // 🔹 CREATE PROJECT
        [HttpPost]
        public IActionResult Create([FromBody] Project project)
        {
            if (!ModelState.IsValid)
                return BadRequest(ModelState);

            project.CreatedBy = 1; // 🔥 Replace with real user later

            _context.Projects.Add(project);
            _context.SaveChanges();

            return Ok(project);
        }

        // 🔹 UPDATE PROJECT
        [HttpPut("{id}")]
        public IActionResult Update(int id, [FromBody] Project updatedProject)
        {
            if (!ModelState.IsValid)
                return BadRequest(ModelState);

            var project = _context.Projects.Find(id);

            if (project == null)
                return NotFound("Project not found");

            project.Name = updatedProject.Name;
            project.Description = updatedProject.Description;

            _context.SaveChanges();

            return Ok(project);
        }

        // 🔹 DELETE PROJECT
        [HttpDelete("{id}")]
        public IActionResult Delete(int id)
        {
            var project = _context.Projects.Find(id);

            if (project == null)
                return NotFound("Project not found");

            _context.Projects.Remove(project);
            _context.SaveChanges();

            return Ok(new { message = "Project deleted successfully" });
        }
    }
}