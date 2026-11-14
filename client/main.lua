local validPositions = {
    left = true,
    right = true,
    top = true,
    bottom = true,
}

local visible = false
local currentText = nil
local currentPosition = nil

local function resolvePosition(position)
    if type(position) == 'string' and validPositions[position] then
      return position
    end
    return Config.DefaultPosition
end

function DrawText(text, position)
    if type(text) ~= 'string' or text == '' then return end

    position = resolvePosition(position)

    if visible and text == currentText and position == currentPosition then return end

    visible = true
    currentText = text
    currentPosition = position

    SendNUIMessage({
        action = 'show',
        text = text,
        position = position,
    })
end

function HideText()
    if not visible then return end

    visible = false
    currentText = nil
    currentPosition = nil

    SendNUIMessage({
        action = 'hide',
    })
end

function IsOpen()
    return visible
end

exports('DrawText', DrawText)
exports('HideText', HideText)
exports('IsOpen', IsOpen)
