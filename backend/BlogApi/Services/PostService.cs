using BlogApi.DTOs;
using BlogApi.Interfaces;
using BlogApi.Models;

namespace BlogApi.Services;

public class PostService : IPostService
{
    private readonly List<BlogPost> _posts = new()
    {
        new BlogPost
        {
            Id = 1,
            Title = "Getting Started with Next.js",
            Content = "Next.js is a powerful React framework that makes building full-stack applications easy...",
            Summary = "Learn the basics of Next.js and how to create your first application.",
            Author = "John Doe",
            CreatedAt = DateTime.UtcNow.AddDays(-5)
        },
        new BlogPost
        {
            Id = 2,
            Title = "Building APIs with ASP.NET Core",
            Content = "ASP.NET Core provides a fast and modular framework for building web APIs...",
            Summary = "A comprehensive guide to creating RESTful APIs with C#.",
            Author = "Jane Smith",
            CreatedAt = DateTime.UtcNow.AddDays(-3)
        },
        new BlogPost
        {
            Id = 3,
            Title = "Styling with Tailwind CSS",
            Content = "Tailwind CSS is a utility-first CSS framework that helps you build custom designs...",
            Summary = "Discover how to create beautiful interfaces with Tailwind CSS.",
            Author = "Bob Johnson",
            CreatedAt = DateTime.UtcNow.AddDays(-1)
        }
    };

    public List<PostSummaryDto> GetAll()
    {
        return _posts.Select(p => new PostSummaryDto
        {
            Id = p.Id,
            Title = p.Title,
            Summary = p.Summary,
            Author = p.Author,
            CreatedAt = p.CreatedAt
        }).ToList();
    }

    public BlogPost? GetById(int id)
    {
        return _posts.FirstOrDefault(p => p.Id == id);
    }

    public BlogPost Create(CreatePostRequestDto request)
    {
        var newPost = new BlogPost
        {
            Id = _posts.Count > 0 ? _posts.Max(p => p.Id) + 1 : 1,
            Title = request.Title,
            Content = request.Content,
            Summary = request.Summary,
            Author = request.Author,
            CreatedAt = DateTime.UtcNow
        };
        _posts.Add(newPost);
        return newPost;
    }

    public bool Delete(int id)
    {
        var post = _posts.FirstOrDefault(p => p.Id == id);
        if (post is null) return false;
        _posts.Remove(post);
        return true;
    }
}
