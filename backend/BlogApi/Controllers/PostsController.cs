using BlogApi.DTOs;
using BlogApi.Interfaces;
using Microsoft.AspNetCore.Mvc;

namespace BlogApi.Controllers;

[ApiController]
[Route("api/[controller]")]
public class PostsController : ControllerBase
{
    private readonly IPostService _postService;

    public PostsController(IPostService postService)
    {
        _postService = postService;
    }

    [HttpGet]
    public IActionResult GetAll()
    {
        return Ok(_postService.GetAll());
    }

    [HttpGet("{id:int}")]
    public IActionResult GetById(int id)
    {
        var post = _postService.GetById(id);
        if (post is null) return NotFound();
        return Ok(post);
    }

    [HttpPost]
    public IActionResult Create([FromBody] CreatePostRequestDto request)
    {
        var post = _postService.Create(request);
        return CreatedAtAction(nameof(GetById), new { id = post.Id }, post);
    }

    [HttpDelete("{id:int}")]
    public IActionResult Delete(int id)
    {
        var deleted = _postService.Delete(id);
        if (!deleted) return NotFound();
        return NoContent();
    }
}
