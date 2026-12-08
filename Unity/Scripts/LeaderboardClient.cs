using System.Collections;
using UnityEngine;
using UnityEngine.Networking;

public class LeaderboardClient : MonoBehaviour
{
    [SerializeField] private string apiBaseUrl = "http://localhost:5050/api";

    public void SubmitCurrentScore(string playerName)
    {
        if (GameSession.Instance == null) return;
        StartCoroutine(PostScore(playerName, GameSession.Instance.CurrentScore));
    }

    private IEnumerator PostScore(string playerName, int score)
    {
        var payload = JsonUtility.ToJson(new ScorePayload
        {
            playerName = playerName,
            gameId = "neon-drift",
            score = score
        });

        using var request = new UnityWebRequest($"{apiBaseUrl}/scores", "POST");
        request.uploadHandler = new UploadHandlerRaw(System.Text.Encoding.UTF8.GetBytes(payload));
        request.downloadHandler = new DownloadHandlerBuffer();
        request.SetRequestHeader("Content-Type", "application/json");
        yield return request.SendWebRequest();

        if (request.result != UnityWebRequest.Result.Success)
        {
            Debug.LogWarning($"Score submission failed: {request.error}");
            yield break;
        }

        Debug.Log("Score submitted to Arcade Atlas.");
    }

    [System.Serializable]
    private class ScorePayload
    {
        public string playerName;
        public string gameId;
        public int score;
    }
}
