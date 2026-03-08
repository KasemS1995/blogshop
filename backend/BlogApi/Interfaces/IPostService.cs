using BlogApi.DTOs;
using BlogApi.Models;

namespace BlogApi.Interfaces;

public interface IPostService
{
    List<PostSummaryDto> GetAll();
    BlogPost? GetById(int id);
    BlogPost Create(CreatePostRequestDto request);
    bool Delete(int id);
}
