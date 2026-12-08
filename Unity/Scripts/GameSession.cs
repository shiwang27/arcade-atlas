using UnityEngine;

public class GameSession : MonoBehaviour
{
    public static GameSession Instance { get; private set; }

    public int CurrentScore { get; private set; }
    public bool IsRunning { get; private set; }

    private void Awake()
    {
        if (Instance != null && Instance != this)
        {
            Destroy(gameObject);
            return;
        }

        Instance = this;
        DontDestroyOnLoad(gameObject);
    }

    public void StartRun()
    {
        CurrentScore = 0;
        IsRunning = true;
    }

    public void AddScore(int amount)
    {
        if (IsRunning) CurrentScore += Mathf.Max(0, amount);
    }

    public void FinishRun()
    {
        IsRunning = false;
    }
}
